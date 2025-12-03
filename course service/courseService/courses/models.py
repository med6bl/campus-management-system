from django.db import models

class Course(models.Model):
    name = models.CharField(max_length=100)
    instructor = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    schedule = models.CharField(max_length=100)

    class Meta:
        db_table = 'courses'

    def __str__(self):
        return self.name


class Student(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    # We need to allow null for university_id since it's a foreign key in DB but not in this Django model
    # Or we can just ignore it since we don't use it here. 
    # But Django might complain if columns don't match exactly if we try to write.
    # For read-only or simple link, this is fine.

    class Meta:
        db_table = 'students'
        managed = False # Let Demo Service manage this table

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class StudentCourse(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    enrollment_date = models.DateTimeField(auto_now_add=True) # Map to enrollment_date column

    class Meta:
        db_table = 'enrollments'
        unique_together = ('student', 'course')

    def __str__(self):
        return f"{self.student} enrolled in {self.course}"
