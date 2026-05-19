import json

from microdot import Microdot, send_file
from microdot.websocket import with_websocket

app = Microdot()
led_state = False

def led_state_controller(state):
    status_text = "ON" if state else "OFF"
    
    return {
        "status_text": status_text,
    }


@app.route('/')
async def index(request):
    return send_file('src/index.html')

@app.route('/components/<path:path>')
async def serve_components(request, path):
    return send_file(f'src/components/{path}')


@app.route('/ws')
@with_websocket
async def ws_handler(request, ws):
    global led_state
    print("--> WebSocket connection verified from browser client!")
    
    # Send initial data values straight away to sync up the interface
    await ws.send(json.dumps(led_state_controller(led_state)))
    
    while True:
        try:
            message = await ws.receive()
            if not message:
                break
                
            data = json.loads(message)
            if data.get("action") == "toggle":
                led_state = not led_state
                print(f"--> Hardware Logic updated state: {led_state}")
            elif data.get("action") == "set_state":
                requested_state = data.get("state", "").upper()
                if requested_state in ("ON", "OFF"):
                    led_state = requested_state == "ON"
                    print(f"--> Hardware Logic forced state: {led_state}")
                
            await ws.send(json.dumps(led_state_controller(led_state)))
            
        except Exception as e:
            print(f"--> WebSocket communication link closed: {e}")
            break

if __name__ == '__main__':
    print("Server initializing on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000)
