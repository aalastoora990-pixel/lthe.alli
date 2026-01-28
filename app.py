import os
from flask import Flask, render_template, request, redirect, url_for


base_dir = os.path.abspath(os.path.dirname(__file__))

app = Flask(__name__, 
            template_folder=os.path.join(base_dir, 'templates'),
            static_folder=os.path.join(base_dir, 'static'))


app.secret_key = 'ali_barber_2026_key'


@app.route("/", methods=["GET"])
def home():
    """عرض صفحة الهبوط الخاصة بعلي"""
    return render_template("login.html")


@app.route("/booking", methods=["POST"])
def booking():
    if request.method == "POST":
        name = request.form.get('name')
        phone = request.form.get('phone')
        service = request.form.get('service')
        
        # إضافة معلومات الجهاز والمتصفح
        user_agent = request.headers.get('User-Agent')
        user_ip = request.remote_addr

        print("\n" + "🔥" * 15)
        print(f"👤 حجز جديد من: {name}")
        print(f"📞 هاتف: {phone}")
        print(f"✂️ الخدمة: {service}")
        print(f"🌐 من جهاز: {user_agent}")
        print(f"📍 IP المستخدم: {user_ip}")
        print("🔥" * 15 + "\n")
        
        return f"""
        <div style="background:#000; color:#22d3ee; height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:sans-serif; text-align:center;">
            <h1 style="font-size:3rem;">تم استلام طلبك يا {name}!</h1>
            <p style="font-size:1.5rem; color:#fff;">علي رح يتصل فيك على الرقم {phone} عشان يثبت الموعد.</p>
            <a href="/" style="margin-top:20px; color:#6366f1; text-decoration:none; border:1px solid #6366f1; padding:10px 20px; border-radius:10px;">العودة للموقع</a>
        </div>
        """


@app.route("/dashboard")
def dashboard():
    """لوحة تحكم خاصة لعلي لإدارة العمل"""
    return render_template("index.html")


if __name__ == "__main__":
    print("🚀 موقع علي للحلاقة المتنقلة انطلق...")
    app.run(debug=True, port=5000)