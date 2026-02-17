from django.contrib import admin
from .models import Category

# Register your models here.
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('Category_name', 'slug', 'description')
    prepopulated_fields = {'slug': ('Category_name',)}

admin.site.register(Category, CategoryAdmin)
