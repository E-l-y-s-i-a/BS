from dotenv import load_dotenv

from gov_system.db import init_db


def main():
    load_dotenv()
    init_db()
    print("MySQL 数据库和数据表初始化完成。")


if __name__ == "__main__":
    main()
