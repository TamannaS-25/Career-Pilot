from rest_framework import viewsets, permissions, decorators
from rest_framework.response import Response
from django.utils.timezone import now
from .models import Course, Progress, Roadmap, Question
from .serializers import CourseSerializer, ProgressSerializer, RoadmapSerializer, QuestionSerializer

class QuestionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        q_type = self.request.query_params.get('type', None)
        if q_type:
            return self.queryset.filter(type=q_type)
        return self.queryset

class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        domain = self.request.query_params.get('domain', None)
        if domain:
            return self.queryset.filter(domain__icontains=domain)
        return self.queryset

class ProgressViewSet(viewsets.ModelViewSet):
    serializer_class = ProgressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Progress.objects.filter(user=self.request.user)

    @decorators.action(detail=False, methods=['post'])
    def update_progress(self, request):
        course_id = request.data.get('course_id')
        percent = int(request.data.get('completion_percent', 100))
        
        try:
            course = Course.objects.get(id=course_id)
            progress, created = Progress.objects.get_or_create(user=request.user, course=course)
            progress.completion_percent = percent
            if percent == 100:
                progress.completed_at = now()
            progress.save()
            
            completed_courses = Progress.objects.filter(user=request.user, completion_percent=100).count()
            enrolled_courses = Progress.objects.filter(user=request.user).count()
            overall = (completed_courses / max(enrolled_courses, 1)) * 100
            
            return Response({
                "course_progress": progress.completion_percent,
                "overall_progress": overall,
                "enrolled": enrolled_courses,
                "completed": completed_courses
            })
        except Exception as e:
            return Response({"error": str(e)}, status=400)
