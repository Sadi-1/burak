import { Request, Response } from "express";
import { T } from "../libs/common";
import MemberService from "../models/Member.service";
import { MemberType } from "../libs/enums/member.enum";
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/members";
import Errors from "../libs/Errors";
import { Message } from "../libs/Errors";

const memberService = new MemberService();

const restaurantController = {} as T;
restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log("goHome");
    res.render("Home");
    // send, json, redirect, and, render
  } catch (err) {
    console.log("Error, goHome:", err);
    res.redirect("/admin");
  }
};

restaurantController.getSignup = (req: Request, res: Response) => {
  try {
    console.log("getSignup");
    res.render("signup");
  } catch (err) {
    console.log("Error, getSignup:", err);
    res.redirect("/admin");

  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
    console.log("getLogin");
    res.render("login");
  } catch (err) {
    console.log("Error, getLogin:", err);
    res.redirect("/admin");
  }
};

restaurantController.processSignup = async (req: AdminRequest, res: Response) => {
  try {
    console.log("processSignup");
    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;
    const result = await memberService.processSignup(newMember);
    req.session.member = result;
    res.send(result);
    
  } catch (err) {
    console.log("Error, processSignup:", err);
    const message = err instanceof Errors ? err.message : "Something went wrong!";
    res.send(
        `<script>alert(${message}); window.location.replace('admin/signup')</script>`
    );

  }
};

restaurantController.processLogin = async (req: AdminRequest, res: Response) => {
  try {
    console.log("processLogin");
    const input: LoginInput = req.body;
    const result = await memberService.processLogin(input);
    req.session.member = result;
    res.send(result);

  } catch (err) {
    console.log("Error, processLogin:", err);
    const message = err instanceof Errors ? err.message : "Something went wrong!";
    res.send(
        `<script>alert(${message}); window.location.replace('admin/login')</script>`
    );

    if (err instanceof Errors) {
      return res.status(err.code).send(err);
    }

    return res.status(500).send({
      message: err instanceof Error ? err.message : "Something went wrong!",
    });
  }
};

restaurantController.logout = async (
  req: AdminRequest,
  res: Response
) => {
  try {
    console.log("logout");
    req.session.destroy(function () {
      res.redirect("/admin");
    });
  } catch (err) {
    console.log("Error, logout:", err);
    res.redirect("/admin");
  }
};

restaurantController.checkAuthSession = async (
  req: AdminRequest,
  res: Response
) => {
  try {
    console.log("checkAuthSession");

    if (req.session?.member) {
      res.send(
        `<script>alert("${req.session.member.memberNick}")</script>`
      );
    } else {
      res.send(
        `<script>alert("${Message.NOT_AUTHENTICATED}")</script>`
      );
    }
  } catch (err) {
    console.log("Error, checkAuthSession:", err);
    res.send(err);
  }
};

export default restaurantController;
