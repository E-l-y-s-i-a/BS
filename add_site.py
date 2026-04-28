import json

from gov_system.site_detector import append_config, detect_site


def main():
    print("=== 站点接入助手 ===")
    url = input("请输入部门公告页网址：").strip()
    if not url:
        print("未输入网址，已退出。")
        return

    department = input("请输入部门名称（可直接回车自动识别）：").strip()
    config = detect_site(url, department=department)

    print("\n识别结果如下：")
    print(json.dumps(config, ensure_ascii=False, indent=2))

    answer = input("\n是否写入 configs/site_configs.json？(y/n): ").strip().lower()
    if answer != "y":
        print("已取消写入。")
        return

    append_config(config)
    print("写入完成。现在你可以运行：python run_crawler.py")


if __name__ == "__main__":
    main()
