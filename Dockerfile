FROM httpd:2.4

COPY login-app/ /usr/local/apache2/htdocs/

EXPOSE 80
