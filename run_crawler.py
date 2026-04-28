import os
import subprocess
import sys

from dotenv import load_dotenv

from gov_system.db import init_db


def main():
    load_dotenv()
    init_db()
    result = subprocess.run(
        [sys.executable, "-m", "scrapy", "crawl", "gov_sites"],
        cwd=os.path.dirname(os.path.abspath(__file__)),
        check=False,
    )
    if result.returncode == 0:
        print("Scrapy 采集完成。")
    else:
        print(f"Scrapy 采集失败，退出码: {result.returncode}")


if __name__ == "__main__":
    main()
