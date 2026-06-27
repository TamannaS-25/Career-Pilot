from rest_framework import views, status, permissions
from rest_framework.response import Response

class ExecuteCodeView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        source_code = request.data.get('source_code')
        language_id = request.data.get('language_id', 71) # 71 is Python in Judge0 usually
        
        # Real logic would be uncommented when API key is available
        # import requests
        # url = "https://judge0-ce.p.rapidapi.com/submissions"
        # querystring = {"base64_encoded":"false","wait":"true"}
        # payload = {"source_code": source_code, "language_id": language_id}
        # headers = {"content-type": "application/json", "X-RapidAPI-Key": "dummy-key"}
        
        try:
            return Response({"stdout": f"Compiled Successfully (Dummy Output)\nOutput for: \n {source_code}"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
