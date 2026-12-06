-- Anchors a human decision to the excerpts Studio verified in the pilot message.
-- Historical rows stay null. Nothing is rewritten.

ALTER TABLE human_decisions
  ADD COLUMN IF NOT EXISTS human_expression_anchor text;
