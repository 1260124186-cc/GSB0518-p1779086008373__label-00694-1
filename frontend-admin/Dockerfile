FROM nginx:1.27-alpine

RUN apk add --no-cache bash

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY src /usr/share/nginx/html

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 80

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
