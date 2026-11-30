from fastapi import FastAPI, Request
from API.Routers.createOrder import router as createOrder
from API.Databases.Database.Orders import createDatabaseOrders
from fastapi.responses import JSONResponse
from API.Routers.getOrder import router as getOrder
from API.Routers.updateOrderSequence import router as updateOrderSequence
from API.Routers.validateCode import router as validateCode
from API.Routers.sendVerification import router as sendVerification
from API.Routers.changeStateOrder import router as chargeStateOrder
from API.Routers.authorization import router as authorization
from API.Middlewares.AuthMiddleware import AuthMiddleware
from API.Routers.editOrder import router as editOrder
from API.Routers.deleteOrder import router as deleteOrder
from API.Routers.public import router as public
import time
from collections import defaultdict
import os
from dotenv import load_dotenv

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

requests_by_ip = defaultdict(list)


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    ip = request.client.host
    now = time.time()

    requests_by_ip[ip] = [t for t in requests_by_ip[ip] if now - t < 1]

    if len(requests_by_ip[ip]) >= 30:
        return JSONResponse(
            status_code=429,
            content={"message": "Limit of 30 requests/second exceeded"},
        )

    requests_by_ip[ip].append(now)

    return await call_next(request)


origins = os.getenv("FRONTEND_URLS").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Set-Cookie"],
)
app.middleware("http")(AuthMiddleware)
app.include_router(createOrder)
app.include_router(getOrder)
app.include_router(updateOrderSequence)
app.include_router(chargeStateOrder)
app.include_router(validateCode)
app.include_router(sendVerification)
app.include_router(authorization)
app.include_router(deleteOrder)
app.include_router(editOrder)
app.include_router(public)

@app.on_event("startup")
def startup():
    createDatabaseOrders()
