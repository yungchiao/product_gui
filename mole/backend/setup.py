import setuptools

REQUIRES = [
    "Flask >= 1.1.1",
    "Flask-API >= 2.0",
    "kubernetes >= 10.0.1, < 11.0.0",
    "requests >= 2.22.0",
    "urllib3 >= 1.25.7",
    "Werkzeug >= 0.16.0",
    "Flask-Cors >= 3.0.8",
    "pyhocon",
    "Jinja2 == 3.1.*"
]

setuptools.setup(
    name="mole-backend",
    version="0.1",
    author="lab product ui team",
    description="backend service of mole",
    packages=setuptools.find_packages(),
    install_requires=REQUIRES,
    classifiers=[
        "Programming Language :: Python :: 3",
        "Topic :: Software Development",
        "Topic :: Software Development :: Libraries",
        "Topic :: Software Development :: Libraries :: Python Modules",
    ],
    python_requires=">=3.6",
)
