import { expect } from "chai";
import sinon from "sinon";
import { InteractionType, InteractionResponseType } from "discord-interactions";
// Pending imports for future tests.
/*import {
  // EXPIRE_CHANNEL,
  // EXPIRE_COMMNAD,
  // EXPIRE_DATE,
} from "../src/commands.js"; */
import server from "../src/server.js";

describe("Server", function () {
  describe("GET /", function () {
    it("should return a greeting message with the Discord app ID", async function ()  {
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

  describe("POST /", function () {
    let verifyDiscordRequestStub;

    beforeEach(function () {
      verifyDiscordRequestStub = sinon.stub(server, "verifyDiscordRequest");
    });

    afterEach(function () {
      verifyDiscordRequestStub.restore();
    });

    it("should handle a PING interaction", async function () {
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

    describe("EXPIRE_CHANNEL", function () {
      it("should return a messsage about the EXPIRE_COMMAND coming soon");
    });
    describe("EXPIRE_DATE", function () {
      it("should return a message about the EXPIRE_DATE coming soon.");
    });
    describe("EXPIRE_COMMAND", function () {
      it(
        "should return a confirmation when EXPIRE_COMMAND command interaction, indicating X messages pending deletion",
      );
    });
  });
});
