/// <reference types="cypress" />

type InterviewStep = {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
};

type InterviewFlowResponse = {
  interviewFlow: {
    positionName: string;
    interviewFlow: {
      id: number;
      description: string;
      interviewSteps: InterviewStep[];
    };
  };
};

type CandidateRow = {
  fullName: string;
  currentInterviewStep: string;
  candidateId: number;
  applicationId: number;
  averageScore: number;
};

describe("Position details page (/positions/:id)", () => {
  const positionId = 1;
  const apiBase = "http://localhost:3010";

  beforeEach(() => {
    cy.intercept(
      "GET",
      `${apiBase}/positions/${positionId}/interviewFlow`,
      { fixture: "interviewFlow.json" }
    ).as("getInterviewFlow");

    cy.intercept(
      "GET",
      `${apiBase}/positions/${positionId}/candidates`,
      { fixture: "candidates.json" }
    ).as("getCandidates");

    cy.visit(`/positions/${positionId}`);
    cy.wait(["@getInterviewFlow", "@getCandidates"]);
  });

  it("shows the position title returned for the requested position_id", () => {
    cy.fixture<InterviewFlowResponse>("interviewFlow.json").then((flow) => {
      const expectedTitle = flow.interviewFlow.positionName;
      cy.get("h2").should("have.text", expectedTitle);
    });
  });

  it("renders one column per interview step, in the order returned by the flow", () => {
    cy.fixture<InterviewFlowResponse>("interviewFlow.json").then((flow) => {
      const steps = flow.interviewFlow.interviewFlow.interviewSteps;

      cy.get(".card-header").should("have.length", steps.length);

      cy.get(".card-header").each(($header, idx) => {
        expect($header.text().trim()).to.equal(steps[idx].name);
      });
    });
  });

  it("places every candidate in the column matching their current step, with the right rating dots", () => {
    cy.fixture<CandidateRow[]>("candidates.json").then((candidates) => {
      candidates.forEach((candidate) => {
        cy.contains(".card-header", candidate.currentInterviewStep)
          .parents(".card")
          .first()
          .as("column");

        cy.get("@column")
          .contains(".card-title", candidate.fullName)
          .parents(".card")
          .first()
          .within(() => {
            cy.get('[aria-label="rating"]').should(
              "have.length",
              candidate.averageScore
            );
          });
      });
    });
  });
});
