# web_assignment_security-analysis

## Introduction?
This is a security analysis on an assignment that was basically creating a website that analyses the potential security vulnerabilities that exist in the website's HTML and JavaScript code. This is also goes to the impact the vulnerabilities have to the user and business. Finally this will go through the mitigation to patch the vulnerabilities so that the person who is reading this can also learn how to patch these vulnerabilities.

## Legal Disclaimer
This is a website that I made during university and so the tools and methods I used on this website that I own are completely legal to use in my case. Please do not replicate any of these unless you are the owner of the website or have permission from the website owner.

## WHY?
The reason why I am performing a security analysis on a first year's university student's website assignment is that I was currently learning how to web technologies, both front-end and back-end work in a security perspective and I want to apply some of the things I have learnt through a project. I often look back on how poorly how it look and remember how I was trying to do my best to put in the requirements that it the assignment asked for a got a decent grade on it. I knew the website's code was insecure but I always wonder if there was more flaws in it than meets the eye.

## Security Issues

### Security Issue #1: localStorage
- vulnerable to cross site scripting (XSS) attacks
- no encryption
- no hashing

- attacker could see the information in plaintext
- attacker could inject XSS code to write, read data easily

- use httpOnly cookies instead

### Security Issue #2: Unsatinised Code
- html injection
- if user knows the path to website, they can input the path to bypass the security check

- could allow for malware to be distributed easily
- could allow for the attacker to access resouces that they are not authorised to see.

- 


### Security Issue #3: Exposed Code
- clearly showing the creditionals for the login page in the JavaScript code

- allows the attacker to login easily

- remove pieces of the code and keep any creditional related stuff on the backend



