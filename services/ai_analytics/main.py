import uvicorn
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from routers import recommendations, fraud, pricing, churn, search, nlp, health, metrics, training
from core.config import settings
from core.logger import logger

app = FastAPI(
    title="E-Commerce AI & Analytics Intelligence Engine",
    description="Enterprise Machine Learning microservice for product recommendations, fraud scoring, dynamic price optimization, search reranking, and customer churn prediction.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    logger.info(f"Incoming request: {request.method} {request.url.path}")
    response = await call_next(request)
    logger.info(f"Completed request: {request.method} {request.url.path} - Status {response.status_code}")
    return response

# Register routers
app.include_router(health.router, prefix="/api/v1/health", tags=["Health & Status"])
app.include_router(metrics.router, prefix="/api/v1/metrics", tags=["Telemetry & Metrics"])
app.include_router(recommendations.router, prefix="/api/v1/recommendations", tags=["Recommendation Engine"])
app.include_router(fraud.router, prefix="/api/v1/fraud", tags=["Fraud Detection"])
app.include_router(pricing.router, prefix="/api/v1/pricing", tags=["Dynamic Pricing Engine"])
app.include_router(churn.router, prefix="/api/v1/churn", tags=["Customer Churn & LTV"])
app.include_router(search.router, prefix="/api/v1/search", tags=["Vector Search & Reranking"])
app.include_router(nlp.router, prefix="/api/v1/nlp", tags=["Review Sentiment & NLP"])
app.include_router(training.router, prefix="/api/v1/training", tags=["Model Training Pipelines"])

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=settings.PORT, reload=settings.DEBUG)
