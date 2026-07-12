from django.db import models

class TodoList(models.Model):
    task = models.CharField()
    completed = models.BooleanField(default=False)

    def __str__(self):
        return self.task