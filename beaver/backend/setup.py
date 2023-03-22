import setuptools

REQUIRES = [
    "Flask >= 1.1.1",
    "Flask-API >= 2.0",
    "Flask-Login >= 0.6.1",
    "kubernetes==21.7.0",
    "requests >= 2.22.0",
    "urllib3 >= 1.25.7",
    "Werkzeug >= 0.16.0",
    "Flask-Cors >= 3.0.8",
    "Jinja2 == 3.1.*",
    "GitPython == 3.1.29",
    "boto3 == 1.26.*",
    "jproperties == 2.1.*",
    "pyyaml"
]

setuptools.setup(
    name="beaver-backend",
    version="0.1",
    author="lab product ui team",
    description="common library for all web APIs of products",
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
