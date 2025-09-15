import baseForm from "@/components/base/baseForm.vue";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

describe("baseForm tests", () => {
  it("does title prop render the correct title in component", () => {
    const wrapper = mount(baseForm, {
      props: {
        title: "Log in",
      },
    });
    const title = wrapper.find("#title");
    expect(title.text()).toContain("Log in");
  });
});
