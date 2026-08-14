from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import ContactSubmission

@api_view(['POST'])
def contact_submit(request):
    data = request.data
    name = data.get('name')
    email = data.get('email')
    subject = data.get('subject', '')
    message = data.get('message')

    if not name or not email or not message:
        return Response({'error': 'Name, email, and message are required.'}, status=status.HTTP_400_BAD_REQUEST)

    submission = ContactSubmission.objects.create(
        name=name,
        email=email,
        subject=subject,
        message=message
    )

    return Response({
        'status': 'success',
        'message': f'Thank you {name}, your message has been received! Pariyashi will get back to you shortly.',
        'id': submission.id
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
def portfolio_stats(request):
    return Response({
        'name': 'Pariyashi Sahu',
        'current_role': 'Software Developer at Cognida.ai',
        'metrics': {
            'enterprise_projects': 6,
            'certifications': 4,
            'domain_verticals': 5,
            'production_deployments': '100% POC to Prod'
        },
        'certifications': [
            'Databricks Certified Machine Learning Professional',
            'Databricks Certified Data Engineer Professional',
            'Databricks Certified Generative AI Engineer Associate',
            'Anthropic Claude Certified Architect – Foundation'
        ],
        'domains': ['Finance / BFSI', 'Aviation / Geospatial AI', 'Construction / Document AI', 'Manufacturing', 'Cybersecurity']
    })

@api_view(['POST'])
def ai_assistant(request):
    user_query = request.data.get('query', '').lower()
    
    # Intelligent response matching logic
    if 'certif' in user_query or 'databricks' in user_query or 'claude' in user_query:
        answer = "Pariyashi holds 4 elite certifications: 3x Databricks Certified (ML Professional, Data Engineer Professional, GenAI Engineer Associate) and Anthropic Claude Certified Architect – Foundation."
    elif 'cognida' in user_query or 'experience' in user_query or 'work' in user_query:
        answer = "Pariyashi joined Cognida.ai as an intern in Jan 2025 and rapidly transitioned into a full-time Software Developer role, building production AI/ML, Anomaly Detection, and Data Pipelines across Finance, Aviation, and Construction."
    elif 'project' in user_query or 'fraud' in user_query or 'anomaly' in user_query or 'chart' in user_query:
        answer = "Her key portfolio projects include Expense Anomaly Detection (Multi-layer LLM + Benford's Law), Real-Time Fraud Detection (Spark + Kafka), VFR Aviation Chart Intelligence (OpenCV + Georeferencing), and Construction PDF Schedule Intelligence."
    elif 'skill' in user_query or 'python' in user_query or 'spark' in user_query or 'llm' in user_query:
        answer = "Pariyashi's technical stack spans Python, PySpark, Apache Kafka, HDFS, PostgreSQL, OpenCV, YOLO, OpenAI API, Anthropic Claude, LangChain, React, FastAPI, Docker, and OpenSearch."
    else:
        answer = f"Pariyashi Sahu is an AI Software Developer specializing in production-grade GenAI, Anomaly Detection, Data Engineering, and Computer Vision across multi-domain enterprise applications."

    return Response({'query': user_query, 'reply': answer})
