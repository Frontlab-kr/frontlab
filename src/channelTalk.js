const CHANNEL_TALK_PLUGIN_KEY = '2c987b36-6503-4135-a769-8c3991a7843e';
const PRODUCTION_HOSTS = new Set(['frontlab.kr', 'www.frontlab.kr']);

export function initChannelTalk() {
	if (!PRODUCTION_HOSTS.has(window.location.hostname)) return;
	if (window.ChannelIO) return;

	const channelIO = function channelIO() {
		channelIO.c(arguments);
	};

	channelIO.q = [];
	channelIO.c = function queueCommand(args) {
		channelIO.q.push(args);
	};

	window.ChannelIO = channelIO;
	window.ChannelIO('boot', {
		pluginKey: CHANNEL_TALK_PLUGIN_KEY,
	});

	const loadChannelTalk = () => {
		if (window.ChannelIOInitialized) return;
		window.ChannelIOInitialized = true;

		const script = document.createElement('script');
		script.type = 'text/javascript';
		script.async = true;
		script.src = 'https://cdn.channel.io/plugin/ch-plugin-web.js';
		document.head.appendChild(script);
	};

	if (document.readyState === 'complete') {
		loadChannelTalk();
	} else {
		window.addEventListener('DOMContentLoaded', loadChannelTalk, { once: true });
		window.addEventListener('load', loadChannelTalk, { once: true });
	}
}
