import os
from rest_framework import views, status, permissions
from rest_framework.response import Response
from openai import OpenAI
from core.models import Roadmap

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY", "dummy-key"))

class ChatbotView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        messages = request.data.get('messages', [])
        
        system_prompt = {
            "role": "system", 
            "content": "You are an expert Career Advisor and Interview Coach. Answer the user's queries about career preparation, real-world skills, and project ideas. Provide actionable, concise, and professional advice."
        }
        
        if not messages:
            return Response({"reply": "Hello! I am your AI Career Advisor. How can I help you with your career preparation today?"}, status=status.HTTP_200_OK)

        api_messages = [system_prompt] + messages
        
        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=api_messages
            )
            bot_reply = response.choices[0].message.content
            return Response({"reply": bot_reply}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"reply": f"Error connecting to AI. Make sure OPENAI_API_KEY is configured. Details: {e}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class GenerateRoadmapView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        domain = request.data.get('domain', 'Web Development')
        
        try:
            steps = [
                {"title": f"Intro to {domain}", "description": "Learn foundations"},
                {"title": "Intermediate skills", "description": "Build projects"},
                {"title": "Advanced / Interview Prep", "description": "Get ready for jobs"}
            ]
            roadmap = Roadmap.objects.create(user=request.user, domain=domain, steps=steps)
            return Response({"roadmap_id": roadmap.id, "domain": domain, "steps": steps}, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
