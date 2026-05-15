from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from backend.services.validator import validate_document

app = FastAPI(title="Validação Inteligente de Documentos")

# Permitir chamadas do frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "API de validação de documentos em execução."}


@app.post("/validar-documento")
async def validar_documento(file: UploadFile = File(...)):
    result = validate_document(file.filename)
    return result