from jproperties import Properties

def get_properties(pathLike:any):
    """
    起因
    ----

    spark-defaults.conf 檔案原先用 `空白` 來分開 key-value, 
    但 Python 的 configparser or jproperties 模組不支援空白分隔的 key-value,
    經過考證, 可知道 Spark 引用源自 Scala(Java) 的 Java.util.properties 套件來讀取 spark-defaults.conf 檔案,
    所幸 Java.util.properties 可以同時支援 `空白` 和 `=` 分隔 key-value

    所以我的解法是：
    把 spark-defaults.conf 的分隔改成 `=` 來分隔 key-value
    然後，用 jproperties 套件來讀取 spark-defaults.conf 檔案

    參照資料:

    Java.util.properties#load()
    https://docs.oracle.com/javase/7/docs/api/java/util/Properties.html#load(java.io.Reader)

    Spark 原始碼 - 讀取 properties 檔案的地方
    https://github.com/apache/spark/blob/764edaf8b2e1c42a32e7bfa058cf8ee26ce02a9e/launcher/src/main/java/org/apache/spark/launcher/AbstractCommandBuilder.java#L293


    """
    props = Properties()
    with open(pathLike, "rb")  as f:
        props.load(f, "utf-8", metadoc=True)
        return props
    return None

def get_properties_by_string(content:str):
    """gets the instance of Properties per input content.
    Use obj['key'].data to get the value of the key.
    """
    props = Properties()
    props.load(content, "utf-8", metadoc=True)
    return props

def write_properties(props:Properties, pathLike):
    """寫入 properties 到檔案
    """
    with open(pathLike, "wb") as f:
        props.store(f, "utf-8", strip_meta=False)
    return props



if __name__ == "__main__":
    props = get_properties("./sample/services/spark/spark-defaults.conf")
    props["spark.master"] = "foobar"
    write_properties(props, "./sample/services/spark/spark-defaults2.conf")
    props2 = get_properties("./sample/services/spark/spark-defaults2.conf")
    assert props2["spark.master"].data == "foobar"
