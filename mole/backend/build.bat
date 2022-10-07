echo activating venv
call venv\Scripts\activate.bat

echo installing waitress for Python in Windows
pip install waitress

echo installing project code...
pip install -e .

echo Starting server...

SET DEPLOYMENT_MODE=standalone
SET DEPLOYMENT_TARGET=development
SET APP_SECRET_KEY=7cf83d7b1da73d3b72686de50de895fd4d2426fc2658c9e2dc18adb691c799e2
SET APP_PREFIX=/
SET APP_SECURE_COOKIES=False
waitress-serve --host=127.0.0.1 --port=4400 mole_entrypoint:app
REM python -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - entrypoint:app