#!/usr/bin/env python3
"""
Gera o cubo JSON agregado (100% anonimizado) para o dashboard interativo
web da UPA de Lagoa Santa em camarajordan.dev.

Lê EXCLUSIVAMENTE os CSVs anonimizados (ISO/IEC 20889:2018) em
upa-lagoa-santa-bi-saude/dados_anonimizados/ — nunca toca no PBIX bruto
nem em dados pessoais de pacientes.
"""

from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

SRC_DIR = Path("/Users/jordanc./Documents/repos-projetos/upa-lagoa-santa-bi-saude/dados_anonimizados")
OUT_PATH = Path("/Users/jordanc./Documents/camarajordan-dev/data/upa-lagoa-santa-cube.json")

RISCOS = [
    {"cor": "Vermelho", "label": "EMERGÊNCIA", "color": "#C62828"},
    {"cor": "Laranja", "label": "MUITO URGENTE", "color": "#EF6C00"},
    {"cor": "Amarelo", "label": "URGENTE", "color": "#D99A00"},
    {"cor": "Verde", "label": "POUCO URGENTE", "color": "#2E7D32"},
    {"cor": "Azul", "label": "NÃO URGENTE", "color": "#1565C0"},
    {"cor": "Branco", "label": "PROCEDIMENTOS", "color": "#78909C"},
]

ESPECIALIDADES = [
    {"key": "CLÍNICA MÉDICA", "short": "Clínica Médica", "color": "#1B4F9C", "shape": "circle"},
    {"key": "PEDIATRIA", "short": "Pediatria", "color": "#0097C7", "shape": "triangle"},
    {"key": "CIRURGIA GERAL", "short": "Cirurgia Geral", "color": "#0A6752", "shape": "square"},
    {"key": "ORTOPEDIA E TRAUMATOLOGIA", "short": "Ortopedia", "color": "#50A625", "shape": "diamond"},
]

MESES = [
    {"short": "jan", "name": "Janeiro", "days": 31},
    {"short": "fev", "name": "Fevereiro", "days": 29},  # 2024 bissexto
    {"short": "mar", "name": "Março", "days": 31},
    {"short": "abr", "name": "Abril", "days": 30},
    {"short": "mai", "name": "Maio", "days": 31},
    {"short": "jun", "name": "Junho", "days": 30},
    {"short": "jul", "name": "Julho", "days": 31},
    {"short": "ago", "name": "Agosto", "days": 31},
    {"short": "set", "name": "Setembro", "days": 30},
    {"short": "out", "name": "Outubro", "days": 31},
    {"short": "nov", "name": "Novembro", "days": 30},
    {"short": "dez", "name": "Dezembro", "days": 31},
]


def main() -> int:
    fm = pd.read_csv(
        SRC_DIR / "f_metricas.csv",
        usecols=["ID_ATENDIMENTO", "Data Senha", "COR", "Especialidade", "ID_MEDICO", "TEMPO DE ESPERA (mm)"],
    )
    dm = pd.read_csv(
        SRC_DIR / "d_medicos.csv",
        usecols=["ID_MEDICO", "Medico", "Especialidade"],
    )

    risco_idx = {r["cor"]: i for i, r in enumerate(RISCOS)}
    esp_idx = {e["key"]: i for i, e in enumerate(ESPECIALIDADES)}

    dm = dm.sort_values("Medico").reset_index(drop=True)
    med_id_to_idx = {int(row.ID_MEDICO): int(idx) for idx, row in dm.iterrows()}
    medicos_out = [
        {"id": int(idx), "nome": str(row.Medico), "esp": esp_idx[str(row.Especialidade)]}
        for idx, row in dm.iterrows()
    ]

    fm["m"] = pd.to_datetime(fm["Data Senha"]).dt.month - 1
    fm["r"] = fm["COR"].map(risco_idx)
    fm["e"] = fm["Especialidade"].map(esp_idx)
    fm["d"] = fm["ID_MEDICO"].astype(int).map(med_id_to_idx)

    assert fm["r"].notna().all(), "COR não mapeada!"
    assert fm["e"].notna().all(), "Especialidade não mapeada!"
    assert fm["d"].notna().all(), "ID_MEDICO não mapeado!"

    agg = (
        fm.groupby(["m", "r", "e", "d"], observed=True)
        .agg(
            atend=("ID_ATENDIMENTO", "nunique"),
            wCount=("TEMPO DE ESPERA (mm)", "count"),
            wSum=("TEMPO DE ESPERA (mm)", "sum"),
        )
        .reset_index()
    )

    rows = [
        [
            int(row.m),
            int(row.r),
            int(row.e),
            int(row.d),
            int(row.atend),
            int(row.wCount),
            int(round(float(row.wSum))),
        ]
        for row in agg.itertuples(index=False)
    ]

    total_atend = sum(r[4] for r in rows)
    total_wcount = sum(r[5] for r in rows)
    total_wsum = sum(r[6] for r in rows)
    mean_wait = total_wsum / total_wcount

    assert total_atend == 80626, f"Esperado 80626, obtido {total_atend}"
    assert abs(mean_wait - 60.968809) < 1e-5, f"Espera média divergente: {mean_wait}"
    assert len(medicos_out) == 172, f"Esperado 172 médicos, obtido {len(medicos_out)}"

    payload = {
        "meta": {
            "unidade": "Hospital Lindouro Avelar",
            "subtitulo": "UPA Lagoa Santa",
            "ano": 2024,
            "fonte": "Base anonimizada (ISO/IEC 20889:2018, k >= 5)",
            "totalAtendimentos": total_atend,
            "mediaEsperaMin": round(mean_wait, 2),
        },
        "meses": MESES,
        "riscos": RISCOS,
        "especialidades": ESPECIALIDADES,
        "medicos": medicos_out,
        # Tuplas: [mesIdx, riscoIdx, espIdx, medIdx, atend, wCount, wSum]
        "rows": rows,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    assert "·" not in text, "Interpunct encontrado no JSON!"
    OUT_PATH.write_text(text, encoding="utf-8")

    size_kb = OUT_PATH.stat().st_size / 1024
    assert size_kb < 150, f"JSON maior que 150 KB: {size_kb:.1f} KB"
    print(f"OK! {OUT_PATH} | {len(rows)} tuplas | {total_atend} atendimentos | espera={mean_wait:.6f} min | {size_kb:.1f} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
