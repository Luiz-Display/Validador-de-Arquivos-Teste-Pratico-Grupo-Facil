from pathlib import Path


def validate_document(filename: str) -> dict:
  

    nome_arquivo = Path(filename).stem.strip()
    extension = Path(filename).suffix.lower()

    if not nome_arquivo:
        return {
            "tipo_documento": "Desconhecido",
            "legivel": False,
            "score_confianca": 0.0,
            "decisao": "Rejeitado",
            "mensagem": "O documento enviado está vazio ou inválido.",
            "campos_extraidos": {
                "nome": "Não encontrado",
                "data_nascimento": "Não encontrada",
                "numero_documento": "Não encontrado"
            }
        }

    if extension in [".jpg", ".jpeg", ".png"]:
        tipo_documento = "RG"
    elif extension == ".pdf":
        tipo_documento = "CNH"
    else:
        tipo_documento = "Desconhecido"

    return {
        "tipo_documento": tipo_documento,
        "legivel": True,
        "score_confianca": 0.92,
        "decisao": "Aprovado",
        "mensagem": "Documento válido e aprovado.",
        "campos_extraidos": {
            "nome": "Leonardo Cristiano",
            "data_nascimento": "10/02/1998",
            "numero_documento": "123456789"
        }
    }