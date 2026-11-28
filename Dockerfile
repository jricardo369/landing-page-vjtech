# Landing VJ Tech + sub-sitios (/team-thunder, /invitacion-vjtech)
# Puerto interno: 80 (red interna docker compose; proxy publica host:80)
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Sitio principal VJ Tech
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js
COPY legal.js /usr/share/nginx/html/legal.js
COPY terminos.html /usr/share/nginx/html/terminos.html
COPY privacidad.html /usr/share/nginx/html/privacidad.html
COPY robots.txt /usr/share/nginx/html/robots.txt
COPY sitemap.xml /usr/share/nginx/html/sitemap.xml
COPY logo.png /usr/share/nginx/html/logo.png
COPY logoBack.png /usr/share/nginx/html/logoBack.png
COPY imgs /usr/share/nginx/html/imgs
COPY manifest.json /usr/share/nginx/html/manifest.json
COPY apple-touch-icon.png /usr/share/nginx/html/apple-touch-icon.png
COPY icons /usr/share/nginx/html/icons

# Sub-sitios servidos por el mismo contenedor
COPY team-thunder /usr/share/nginx/html/team-thunder
COPY invitacion-vjtech /usr/share/nginx/html/invitacion-vjtech

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1
