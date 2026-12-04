import os
from datetime import datetime
from flask import Flask, render_template, request, redirect, url_for, flash, abort

from config import Config
from extensions import db
from models import Enquiry, ScholarshipApplication


app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)


TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "templates")


def render_page(*template_options, **context):
    """Render the first existing template from the supplied options."""
    for template in template_options:
        template_path = os.path.join(TEMPLATE_DIR, template.replace("/", os.sep))
        if os.path.isfile(template_path):
            return render_template(template, **context)
    abort(404, description="Page template not found.")


@app.context_processor
def inject_site_data():
    return {
        "site_phone": "+91 9250923361",
        "site_email": "info@ivypro.in",
        "current_year": datetime.now().year,
    }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/about")
def about():
    return render_page("about/about.html", "about/index.html")


@app.route("/why-ivypro")
def why_ivypro():
    return render_page("about/why-ivypro.html", "about/about.html")


@app.route("/careers")
def careers():
    return render_page("about/careers.html", "about/about.html")


@app.route("/programs")
def programs():
    return render_page("programs.html", "programs/index.html")


@app.route("/services")
def services():
    return render_page("services/index.html")


@app.route("/services/pre-college")
def pre_college():
    return render_page("services/pre-college.html")


@app.route("/services/admission")
def admission():
    return render_page("services/admission.html")


@app.route("/services/career-counselling")
def career_counselling():
    return render_page("services/career-counselling.html")


@app.route("/services/test-preparation")
def test_preparation():
    return render_page("services/test-preparation.html")


@app.route("/services/financial-plan")
def financial_plan():
    return render_page("services/financial-plan.html")


@app.route("/services/visa-guidance")
def visa_guidance():
    return render_page("services/visa-guidance.html")


@app.route("/memberships")
def memberships():
    return render_page("services/memberships.html", "services/index.html")


@app.route("/summer-programs")
def summer_programs():
    return render_page("services/summer-programs.html")


@app.route("/blog")
def blog():
    return render_page("blog/index.html")


@app.route("/events")
def events():
    return render_page("events/index.html")


@app.route("/scholarships", methods=["GET", "POST"])
def scholarships():
    if request.method == "POST":
        application = ScholarshipApplication(
            full_name=request.form.get("full_name", "").strip(),
            email=request.form.get("email", "").strip(),
            phone=request.form.get("phone", "").strip(),
            scholarship_type=request.form.get("scholarship_type", "").strip(),
            academic_score=request.form.get("academic_score", "").strip(),
            study_destination=request.form.get("study_destination", "").strip(),
        )

        if not application.full_name or not application.email or not application.phone or not application.scholarship_type:
            flash("Please complete all required scholarship fields.", "error")
            return redirect(url_for("scholarships") + "#scholarship-form")

        db.session.add(application)
        db.session.commit()
        flash("Your scholarship enquiry has been submitted successfully. Our team will contact you soon.", "success")
        return redirect(url_for("scholarships") + "#scholarship-form")

    return render_template("scholarships.html")


@app.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        enquiry = Enquiry(
            full_name=request.form.get("full_name", "").strip(),
            email=request.form.get("email", "").strip(),
            phone=request.form.get("phone", "").strip(),
            interest=request.form.get("interest", "").strip(),
            message=request.form.get("message", "").strip(),
        )

        if not enquiry.full_name or not enquiry.email or not enquiry.phone or not enquiry.interest:
            flash("Please complete all required fields.", "error")
            return redirect(url_for("contact") + "#enquiry-form")

        db.session.add(enquiry)
        db.session.commit()
        flash("Thanks! Your enquiry has been received. We will contact you shortly.", "success")
        return redirect(url_for("contact") + "#enquiry-form")

    return render_page("contact/contact.html")


@app.route("/faq")
def faq():
    return render_page("policies/faq.html")


@app.route("/privacy-policy")
def privacy_policy():
    return render_page("policies/privacy-policy.html")


@app.route("/refund-policy")
def refund_policy():
    return render_page("policies/refund-policy.html")


@app.route("/terms")
def terms():
    return render_page("policies/terms.html")


@app.errorhandler(404)
def page_not_found(error):
    return render_page("errors/404.html"), 404


@app.errorhandler(500)
def internal_server_error(error):
    return render_page("errors/500.html"), 500


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)
