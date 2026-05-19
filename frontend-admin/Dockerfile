FROM nginx:1.27.3-alpine

ENV VITE_ZHIPU_API_KEY=""

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY src /usr/share/nginx/html

COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 80

CMD ["/docker-entrypoint.sh"]
