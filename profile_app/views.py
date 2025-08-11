from django.shortcuts import render


def profile(request):
    """
    Profile view that displays personal information.
    Passes name, bio, and skills list to the template.
    """
    context = {
        'name': 'John Doe',
        'bio': 'I am a passionate software developer with expertise in web technologies and a love for creating user-friendly applications.',
        'skills': [
            'Python',
            'Django',
            'JavaScript',
            'HTML/CSS',
            'React',
            'PostgreSQL',
            'Git',
            'Docker'
        ]
    }
    return render(request, 'profile_app/profile.html', context)
