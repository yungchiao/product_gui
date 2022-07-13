from api.base_app import create_app
from api.config import Config

config = Config.from_env()

app = create_app(name=__name__, config=config)

if __name__ == "__main__":
    app.run()
