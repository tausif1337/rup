# Use PyMySQL as the MySQLdb driver so we avoid compiling mysqlclient on Windows.
import pymysql

pymysql.install_as_MySQLdb()
