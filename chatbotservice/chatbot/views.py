from rest_framework.decorators import api_view
from rest_framework.response import Response

# Simple translation dictionary (mock implementation)
TRANSLATIONS = {
    'french': {
        'hello': 'bonjour',
        'goodbye': 'au revoir',
        'thank you': 'merci',
        'please': 's\'il vous plaît',
        'yes': 'oui',
        'no': 'non',
    },
    'arabic': {
        'hello': 'مرحبا',
        'goodbye': 'وداعا',
        'thank you': 'شكرا',
        'please': 'من فضلك',
        'yes': 'نعم',
        'no': 'لا',
    }
}

@api_view(['POST'])
def summarize_view(request):
    text = request.data.get('text', '')
    if not text:
        return Response({"error": "No text provided"}, status=400)

    try:
        # Simple summarization: take first 100 characters
        words = text.split()
        if len(words) <= 20:
            summary = text
        else:
            summary = ' '.join(words[:20]) + '...'
        
        return Response({"summary": summary})
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@api_view(['POST'])
def translate_view(request):
    text = request.data.get('text', '')
    target = request.data.get('target', 'french').lower()

    if not text:
        return Response({"error": "No text provided"}, status=400)

    try:
        text_lower = text.lower().strip()
        
        if target in ['french', 'arabic']:
            # Check if we have a translation
            if text_lower in TRANSLATIONS.get(target, {}):
                translation = TRANSLATIONS[target][text_lower]
            else:
                # Simple mock translation
                translation = f"[{target.upper()}] {text}"
        elif target == 'english':
            translation = text  # Already in English
        else:
            translation = f"Unsupported language. Try English, French, or Arabic."
        
        return Response({"translation": translation})
    except Exception as e:
        return Response({"error": str(e)}, status=500)
