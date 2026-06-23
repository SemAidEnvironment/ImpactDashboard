# ImpactDashboard

Public-facing Mount Elgon restoration dashboard.

## Local development

Run the local Python server from PyCharm or a terminal:

```bash
python server.py
```

Then open:

```text
http://127.0.0.1:5000/
```

## PythonAnywhere deployment with Git

PythonAnywhere does not run `python server.py` directly. It imports the WSGI
`application` from `server.py`.

### First deploy

1. Push this project to a GitHub repository.
2. On PythonAnywhere, open a Bash console.
3. Clone the repository:

```bash
cd ~
git clone https://github.com/YOUR_GITHUB_USERNAME/ImpactDashboard.git
```

If your repository has a different name, the folder name will also be different.
The examples below assume the folder is:

```text
/home/YOUR_PYTHONANYWHERE_USERNAME/ImpactDashboard
```

4. Go to the PythonAnywhere Web tab.
5. Add a new web app.
6. Choose Manual configuration.
7. Choose Python 3.12 or 3.13.
8. Open the WSGI configuration file and replace it with:

```python
import sys

project_path = "/home/YOUR_PYTHONANYWHERE_USERNAME/ImpactDashboard"

if project_path not in sys.path:
    sys.path.insert(0, project_path)

from server import application
```

9. Click Reload.

### Updating the live site

After pushing changes to GitHub, update PythonAnywhere with:

```bash
cd ~/ImpactDashboard
git pull --ff-only
```

Then reload the web app from the Web tab.

### Semi-automatic update task

To pull and reload using one command:

1. On PythonAnywhere, go to Account -> API Token and generate a token.
2. Open a new Bash console so `$API_TOKEN` is available.
3. Run:

```bash
export PA_USERNAME=YOUR_PYTHONANYWHERE_USERNAME
export PA_DOMAIN=YOUR_PYTHONANYWHERE_USERNAME.pythonanywhere.com
export PA_HOST=www.pythonanywhere.com
bash ~/ImpactDashboard/pythonanywhere_deploy.sh
```

Use `PA_HOST=eu.pythonanywhere.com` if your account is on the EU PythonAnywhere
site.

You can also put the same command in a PythonAnywhere scheduled task if you want
PythonAnywhere to pull from GitHub periodically.
