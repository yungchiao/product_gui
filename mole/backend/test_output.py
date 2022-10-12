import subprocess

EXT_JAR_LOCATION = "./instance/json-hocon.jar"

def toHocon(path_to_src:str, path_to_dest:str):
  """convert a JSON file to a HOCON file."""
  command = f"java -cp {EXT_JAR_LOCATION} net.shiue.HoconJsonConverter HOCON {path_to_src} {path_to_dest}"
  cp = subprocess.run(command, check=True, shell=False)

def toJson(path_to_src:str, path_to_dest:str):
  """converts a HOCON file to JSON file."""
  command = f"java -cp {EXT_JAR_LOCATION} net.shiue.HoconJsonConverter JSON {path_to_src} {path_to_dest}"
  cp = subprocess.run(command, check=True, shell=False)


if __name__ == "__main__":
    toHocon("_temp4dab.json", "foobar.conf")
    # toJson("foobar.conf", "example_2.json")

