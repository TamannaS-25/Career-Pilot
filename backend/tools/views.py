from rest_framework import views, permissions, status
from rest_framework.response import Response
from django.core.files.base import ContentFile
from io import BytesIO
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from .models import Resume, Certificate
from core.models import Course

class GenerateResumeView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        resume_data = request.data.get('resume_data', {})
        
        buffer = BytesIO()
        p = canvas.Canvas(buffer, pagesize=letter)
        p.drawString(100, 750, f"Resume: {request.user.username}")
        y = 700
        for key, value in resume_data.items():
            p.drawString(100, y, f"{key.capitalize()}: {value}")
            y -= 25
        p.showPage()
        p.save()
        
        pdf_file = ContentFile(buffer.getvalue(), name=f"{request.user.username}_resume.pdf")
        resume, created = Resume.objects.get_or_create(user=request.user)
        resume.resume_data = resume_data
        resume.generated_pdf.save(pdf_file.name, pdf_file)
        resume.save()

        return Response({"message": "Resume generated", "url": resume.generated_pdf.url}, status=status.HTTP_201_CREATED)

class GenerateCertificateView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        course_id = request.data.get('course_id')
        try:
            course = Course.objects.get(id=course_id)
        except Course.DoesNotExist:
            return Response({"error": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
            
        buffer = BytesIO()
        p = canvas.Canvas(buffer, pagesize=letter)
        p.setFont("Helvetica-Bold", 24)
        p.drawString(100, 600, "Certificate of Completion")
        p.setFont("Helvetica", 14)
        p.drawString(100, 550, f"This is to certify that {request.user.username}")
        p.drawString(100, 520, f"has successfully completed the course:")
        p.setFont("Helvetica-Bold", 16)
        p.drawString(100, 480, f"{course.course_name}")
        p.showPage()
        p.save()
        
        pdf_file = ContentFile(buffer.getvalue(), name=f"{request.user.username}_{course.course_name}_cert.pdf")
        cert = Certificate.objects.create(user=request.user, course=course)
        cert.certificate_pdf.save(pdf_file.name, pdf_file)
        cert.save()

        return Response({"message": "Certificate generated", "url": cert.certificate_pdf.url}, status=status.HTTP_201_CREATED)
