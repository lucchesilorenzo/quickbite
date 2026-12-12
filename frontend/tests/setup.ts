import "@testing-library/jest-dom/vitest";
import { server } from "./mocks/server";
import "blob-polyfill";

import "@/lib/i18n";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const ignoredMessages = ["Could not parse CSS stylesheet"];

vi.spyOn(console, "error").mockImplementation((message) => {
  if (ignoredMessages.some((v) => message.includes(v))) return;
});

beforeEach(() => {
  vi.clearAllMocks();
});

vi.mock("@/contexts/AuthProvider", () => ({
  useAuth: vi.fn().mockReturnValue({ user: undefined }),
}));

vi.mock("@toolpad/core/useNotifications", () => ({
  useNotifications: vi.fn().mockReturnValue({
    show: vi.fn(),
    close: vi.fn(),
  }),
}));

vi.mock("react-intersection-observer", () => ({
  useInView: vi.fn().mockReturnValue({
    ref: vi.fn(),
    inView: false,
  }),
}));
