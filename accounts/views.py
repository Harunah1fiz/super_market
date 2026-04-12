from django.shortcuts import render

# Create your views here.
def login(request):
    context = {

    }
    render(request,'account/login.html', context )

def profile(request):
    return render(request, 'account/profile.html')
