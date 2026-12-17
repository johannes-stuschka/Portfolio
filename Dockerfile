# syntax=docker/dockerfile:1
# Builds the live site on Railway: the portfolio from this repository plus the live versions of my
# projects under /join/, /brave-fox/ and /pollapp/. Each project lives in its own repository and is
# fetched from its main branch at build time, so this repository only holds the portfolio itself.

# same Node (and npm) version PollApp is developed with, so npm ci accepts its lock file
FROM node:24.13.0-slim AS pollapp
ENV NG_CLI_ANALYTICS=false
ADD https://github.com/johannes-stuschka/PollApp.git#main /src
WORKDIR /src
RUN npm ci && npx ng build --base-href /pollapp/

FROM caddy:2-alpine
COPY <<'CADDY' /etc/caddy/Caddyfile
{
	admin off
	auto_https off
	persist_config off
}

:{$PORT:80} {
	root * /srv
	encode zstd gzip
	# pages are always checked for a newer version, so an update shows up right away
	@pages path */ *.html
	header @pages Cache-Control "public, max-age=0, must-revalidate"
	# join and brave fox files keep their names across updates, so they are always checked too
	@projects path /join/* /brave-fox/*
	header @projects Cache-Control "no-cache"
	file_server
}
CADDY
COPY . /srv
ADD https://github.com/johannes-stuschka/Join.git#main /srv/join
ADD https://github.com/johannes-stuschka/Brave-Fox.git#main /srv/brave-fox
COPY --from=pollapp /src/dist/PollApp/browser /srv/pollapp
