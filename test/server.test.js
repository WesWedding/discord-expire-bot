import { assert, expect } from "chai";
import sinon from 'sinon';
import {InteractionType, InteractionResponseType } from 'discord-interactions';
import { EXPIRE_CHANNEL, EXPIRE_COMMNAD, EXPIRE_DATE } from '../src/commands.js';
import server from '../src/server.js'

describe("Array", function () {
  describe("#indexOf()", function () {
    it("should return -1 when the value is not present", function () {
      expect([1, 2, 3].indexOf(4)).to.equal(-1);
    });
  });
});

describe("Server", () => {
  describe("GET /", () => {
    it("should return a greeting message with the Discord app ID", async () => {
      const request = {
        method: "GET",
        url: new URL("/", "http://discordo.exmaple"),
      };
      const env = { DISCORD_APPLICATION_ID: "123456789" };

      const response = await server.fetch(request, env);
      const body = await response.text();
      expect(body).to.equal("👋 123456789");
    });
  });

  describe("POST /", () => {
    let verifyDiscordRequestStub;

    beforeEach(() => {
      verifyDiscordRequestStub = sinon.stub(server, "verifyDiscordRequest");
    });

    afterEach(() => {
      verifyDiscordRequestStub.restore();
    });

    it("should handle a PING interaction", async () => {
      const interaction = {
        type: InteractionType.PING,
      };

      const request = {
        method: "POST",
        url: new URL("/", "http://discordo.example"),
      };

      const env = {};

      verifyDiscordRequestStub.resolves({
        isValid: true,
        interaction: interaction,
      });

      const response = await server.fetch(request, env);
      const body = await response.json();
      expect(body.type).to.equal(InteractionResponseType.PONG);
    });

    it("should handle an EXPIRE_CHANNEL command interaction", async () => {
      const interaction = {
        type: InteractionType.APPLICATION_COMMAND,
        data: {
          name: EXPIRE_CHANNEL.name,
        },
      };

      const request = {
        method: "POST",
        url: new URL("/", "http://discordo.example"),
      };

      const env = {};

      verifyDiscordRequestStub.resolves({
        isValid: true,
        interaction: interaction,
      });
    });
  });
});
