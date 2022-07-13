from api.config import Config
from tumblebug_api import create_tb_app

config = Config.from_env()

app = create_tb_app(config=config)

if __name__ == "__main__":
    app.run()
