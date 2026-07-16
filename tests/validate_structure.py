import json
from pathlib import Path


ROOT = Path(__file__).parents[1]
MINIPROGRAM = ROOT / "miniprogram"


def main() -> None:
    config = json.loads((MINIPROGRAM / "app.json").read_text(encoding="utf-8"))
    expected_pages = {
        "pages/index/index",
        "pages/role/role",
        "pages/tasks/tasks",
        "pages/publish/publish",
        "pages/publish-form/publish-form",
        "pages/task-detail/task-detail",
        "pages/my-tasks/my-tasks",
        "pages/orders/orders",
        "pages/evaluate/evaluate",
        "pages/profile/profile",
        "pages/family/family",
        "pages/community-settings/community-settings",
    }
    assert expected_pages.issubset(config["pages"])
    tab_paths = {item["pagePath"] for item in config["tabBar"]["list"]}
    assert tab_paths == {
        "pages/index/index",
        "pages/tasks/tasks",
        "pages/my-tasks/my-tasks",
        "pages/publish/publish",
        "pages/orders/orders",
        "pages/profile/profile",
    }
    publish_source = (MINIPROGRAM / "pages/publish/publish.js").read_text(encoding="utf-8")
    form_source = (MINIPROGRAM / "pages/publish-form/publish-form.js").read_text(encoding="utf-8")
    orders_source = (MINIPROGRAM / "pages/orders/orders.js").read_text(encoding="utf-8")
    assert "warmHomeOrders" in form_source and "status: 'pending'" in form_source
    assert "warmHomeOrders" in orders_source
    assert "陪同就医" in publish_source and "快递代拿" in publish_source
    detail_source = (MINIPROGRAM / "pages/task-detail/task-detail.js").read_text(encoding="utf-8")
    assert "status: 'accepted'" in detail_source and "receiverId" in detail_source
    assert (MINIPROGRAM / "custom-tab-bar/index.js").exists()
    user_source = (MINIPROGRAM / "utils/user.js").read_text(encoding="utf-8")
    assert "userId" in user_source and "roles" in user_source and "getServiceCount" in user_source
    assert "currentRole" in user_source and "setCurrentRole" in user_source
    assert "publisherId" in form_source
    assert "getCurrentUser" in detail_source
    my_tasks_source = (MINIPROGRAM / "pages/my-tasks/my-tasks.js").read_text(encoding="utf-8")
    orders_page_source = (MINIPROGRAM / "pages/orders/orders.js").read_text(encoding="utf-8")
    assert "servicing" in my_tasks_source and "completed" in my_tasks_source
    assert "startTime" in my_tasks_source and "completedTime" in my_tasks_source
    assert "statusLabel" in orders_page_source
    evaluate_source = (MINIPROGRAM / "pages/evaluate/evaluate.js").read_text(encoding="utf-8")
    assert "rating" in evaluate_source and "comment" in evaluate_source and "serviceTime" in evaluate_source
    assert "completed" in orders_page_source and "evaluateOrder" in orders_page_source
    profile_source = (MINIPROGRAM / "pages/profile/profile.js").read_text(encoding="utf-8")
    index_source = (MINIPROGRAM / "pages/index/index.js").read_text(encoding="utf-8")
    assert "getDisplayProfile" in profile_source and "getCurrentRole" in index_source and "getCreditStats" in profile_source
    assert "community" in form_source and "publisherId" in form_source
    community_source = (MINIPROGRAM / "pages/community-settings/community-settings.js").read_text(encoding="utf-8")
    tasks_source = (MINIPROGRAM / "pages/tasks/tasks.js").read_text(encoding="utf-8")
    matching_source = (MINIPROGRAM / "utils/matching.js").read_text(encoding="utf-8")
    assert "sortTasksForUser" in tasks_source and "matchLabel" in matching_source
    assert "updateCommunity" in community_source and "serviceRadiusKm" in community_source
    assert "copyLocalBackup" in profile_source and "manageFamily" in profile_source
    family_source = (MINIPROGRAM / "pages/family/family.js").read_text(encoding="utf-8")
    assert "getFamilyMembers" in family_source and "addFamilyMember" in family_source
    assert "selectFamilyMember" in family_source and "familyRoleOptions" in family_source
    assert "exportLocalBackup" in user_source and "warmHomeFamilyMembers" in user_source
    assert "社区" in (MINIPROGRAM / "pages/publish-form/publish-form.wxml").read_text(encoding="utf-8")
    assert "详细地点将在接单后确认" in (MINIPROGRAM / "pages/task-detail/task-detail.wxml").read_text(encoding="utf-8")
    for page in expected_pages:
        assert (MINIPROGRAM / f"{page}.js").exists()
        assert (MINIPROGRAM / f"{page}.wxml").exists()
    print("warm-home structure validation passed")


if __name__ == "__main__":
    main()
