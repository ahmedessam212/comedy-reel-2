import {Config} from '@remotion/cli/config';
Config.setBrowserExecutable('/usr/bin/google-chrome');
Config.setConcurrency(2);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(14);
Config.setPixelFormat('yuv420p');
