
from flask import Blueprint, render_template

main = Blueprint("main", __name__)


@main.route("/")
def home():
    return render_template("index.html")


@main.route("/about")
def about():
    return render_template("about/about.html")

@main.route("/programs")
def programs():
    return render_template("programs.html")


@main.route("/services/admission")
def admission():
    return render_template("services/admission.html")


# CAREER COUNSELLING PAGE
@main.route("/services/career-counselling")
def career_counselling():
    return render_template("services/career-counselling.html")