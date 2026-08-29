import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import {
  signPromotionApproval,
  verifyOperatorToken,
  type ApprovalDecision,
} from "@/lib/promotionApproval";

interface ApprovalRequestBody {
  manifest_sha256?: unknown;
  decision?: unknown;
}

function jsonError(status: number, message: string): Response {
  return Response.json(
    { ok: false, error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export const Route = createFileRoute("/scrappy-approval.json")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!verifyOperatorToken(request.headers.get("authorization"))) {
          return jsonError(401, "operator authentication required");
        }

        let body: ApprovalRequestBody;
        try {
          body = (await request.json()) as ApprovalRequestBody;
        } catch {
          return jsonError(400, "request body must be valid JSON");
        }

        if (typeof body.manifest_sha256 !== "string") {
          return jsonError(400, "manifest_sha256 is required");
        }
        if (body.decision !== "approved" && body.decision !== "rejected") {
          return jsonError(400, "decision must be approved or rejected");
        }

        try {
          const approval = signPromotionApproval({
            manifestSha256: body.manifest_sha256,
            decision: body.decision as ApprovalDecision,
          });
          return Response.json(
            {
              ok: true,
              approval,
              authority: {
                execution: false,
                merge: false,
                deploy: false,
              },
            },
            {
              headers: {
                "Cache-Control": "no-store",
              },
            },
          );
        } catch {
          return jsonError(503, "approval signing is not correctly configured");
        }
      },
    },
  },
});
