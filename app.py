from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request

from gov_system.analytics import (
    build_department_matrix,
    build_hot_topics,
    build_trend,
    build_summary,
)
from gov_system.db import init_db
from gov_system.models import list_articles


load_dotenv()
app = Flask(__name__)
init_db()


@app.route("/")
def dashboard():
    return render_template("dashboard.html", summary=build_summary())


@app.route("/articles")
def articles_page():
    keyword = request.args.get("keyword", "").strip()
    department = request.args.get("department", "").strip()
    articles = list_articles(keyword=keyword, department=department)
    return render_template("articles.html", articles=articles, keyword=keyword, department=department)


@app.route("/api/articles")
def api_articles():
    keyword = request.args.get("keyword", "").strip()
    department = request.args.get("department", "").strip()
    return jsonify(list_articles(keyword=keyword, department=department))


@app.route("/api/hot_topics")
def api_hot_topics():
    return jsonify(build_hot_topics())


@app.route("/api/trend")
def api_trend():
    topic = request.args.get("topic", "数字经济")
    return jsonify(build_trend(topic))


@app.route("/api/dept_analysis")
def api_dept_analysis():
    return jsonify(build_department_matrix())


if __name__ == "__main__":
    app.run(debug=True)
