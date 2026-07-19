#!/usr/bin/env python3
"""Gera data/data.json a partir dos PDFs em esquemas/.
Convenção de nome: marca-modelo-ano-sistema.pdf (hifenizado, minúsculo).
Ex: fiat-palio-2012-injecao-eletronica.pdf
"""
import json
import os
import re
from datetime import date

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESQ_DIR = os.path.join(BASE, "esquemas")
DATA_FILE = os.path.join(BASE, "data", "data.json")

REPO_RAW = "valtaireloisiojunior-del/portal-esquemas-electricos"  # ajuste se necessário


def normalizar(s):
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def parse_nome(nome_arquivo):
    base = nome_arquivo.rsplit(".", 1)[0]
    partes = base.split("-")
    marca = partes[0] if len(partes) > 0 else "Desconhecido"
    modelo = partes[1] if len(partes) > 1 else "Desconhecido"
    ano = partes[2] if len(partes) > 2 and partes[2].isdigit() else "ND"
    sistema = " ".join(partes[3:]) if len(partes) > 3 else "Geral"
    return (
        marca.capitalize(),
        modelo.capitalize(),
        ano,
        sistema.replace("-", " ").title(),
    )


def main():
    esquemas = []
    if os.path.isdir(ESQ_DIR):
        for f in sorted(os.listdir(ESQ_DIR)):
            if f.lower().endswith(".pdf"):
                marca, modelo, ano, sistema = parse_nome(f)
                link = f"https://github.com/{REPO_RAW}/raw/main/esquemas/{f}"
                esquemas.append({
                    "id": len(esquemas) + 1,
                    "marca": marca,
                    "modelo": modelo,
                    "ano": ano,
                    "sistema": sistema,
                    "pdf": link,
                    "autor": "Comunidade",
                    "data": date.today().isoformat(),
                    "obs": "",
                })

    saida = {
        "ultima_atualizacao": date.today().isoformat(),
        "esquemas": esquemas,
    }
    os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
    with open(DATA_FILE, "w", encoding="utf-8") as fp:
        json.dump(saida, fp, ensure_ascii=False, indent=2)
    print(f"Gerado data.json com {len(esquemas)} esquemas.")


if __name__ == "__main__":
    main()
