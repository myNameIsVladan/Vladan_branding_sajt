FROM node:24-alpine
WORKDIR /app
COPY most.mjs .
# Volumen za soket preuzima vlasnika ovog foldera
RUN mkdir -p /run/most && chown node:node /run/most
USER node
HEALTHCHECK --interval=60s --timeout=12s --start-period=10s --retries=3 \
  CMD node -e "require('node:http').get({socketPath:'/run/most/most.sock',path:'/zdravlje'},r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"
CMD ["node", "most.mjs"]
