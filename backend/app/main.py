from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from app.core.workflow import run_workflow
import asyncio

app = FastAPI()

# ✅ CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ WEBSOCKET ROUTE
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("✅ Client connected")

    try:
        while True:
            # 🔥 Receive task from frontend
            task = await websocket.receive_text()
            print(f"📩 Task received: {task}")

            result = run_workflow(task)

            # 🔥 STREAM LOGS
            for log in result["logs"]:
                await websocket.send_json({
                    "type": "log",
                    "data": log
                })
                await asyncio.sleep(0.4)

            # 🔥 STREAM AUDIT DATA
            for a in result["audit"]:
                await websocket.send_json({
                    "type": "audit",
                    "data": a
                })

            # 🔥 END SIGNAL
            await websocket.send_json({"type": "end"})

    except WebSocketDisconnect:
        print("❌ Client disconnected safely")