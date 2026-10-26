FROM nginx:alpine

WORKDIR /usr/share/nginx/html

RUN rm -f index.html

COPY index.html .
# Apenas para documentar a porta
EXPOSE 80

CMD [ "nginx", "-g", "daemon off;" ]
