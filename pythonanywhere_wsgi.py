import sys

# Replace YOUR_USERNAME with your PythonAnywhere username.
project_path = "/home/YOUR_USERNAME/ImpactDashboard"

if project_path not in sys.path:
    sys.path.insert(0, project_path)

from server import application
