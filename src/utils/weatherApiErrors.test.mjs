import assert from "node:assert/strict";
import test from "node:test";
import {
  getWeatherApiErrorMessage,
  MissingWeatherApiKeyError,
} from "./weatherApiErrors.mjs";

test("preserves the missing API key message", () => {
  const error = new MissingWeatherApiKeyError();
  assert.equal(getWeatherApiErrorMessage(error), error.message);
});

test("explains invalid API keys", () => {
  const error = { isAxiosError: true, response: { status: 401 } };
  assert.match(getWeatherApiErrorMessage(error), /API key is invalid or inactive/);
});

test("explains API rate limits", () => {
  const error = { isAxiosError: true, response: { status: 429 } };
  assert.match(getWeatherApiErrorMessage(error), /request limit reached/);
});

test("explains network failures", () => {
  const error = { isAxiosError: true, request: {} };
  assert.match(getWeatherApiErrorMessage(error), /internet connection/);
});

test("uses the supplied not-found and fallback messages", () => {
  const notFound = { isAxiosError: true, response: { status: 404 } };
  const unavailable = { isAxiosError: true, response: { status: 503 } };

  assert.equal(
    getWeatherApiErrorMessage(notFound, { notFound: "City not found." }),
    "City not found."
  );
  assert.equal(
    getWeatherApiErrorMessage(unavailable, { fallback: "Location unavailable." }),
    "Location unavailable."
  );
});
