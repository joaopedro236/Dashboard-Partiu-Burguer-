from fastapi import APIRouter

router = APIRouter()


@router.get("/")
@router.head("/")
def public():
    return {"Status": True}
