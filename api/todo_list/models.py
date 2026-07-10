from django.db import models

class TodoList(models.Model):
    task = models.CharField()

    def __str__(self):
        return self.task