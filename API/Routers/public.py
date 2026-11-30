from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def public():
    return {"Status": True}
