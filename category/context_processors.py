from .models import Category


# looping through dropdown list & Go to settings.py & add this in context_processors on the TEMPLATES list
def menu_links(request):
    links = Category.objects.all()
    return dict(links=links)